import { useEffect, useState } from 'react'
import { categories } from '../data/categories'
import DatePicker from 'react-date-picker';
import 'react-date-picker/dist/DatePicker.css';
import 'react-calendar/dist/Calendar.css';
import type { Value, DraftExpense } from '../types';
import ErrorMessage from './ErrorMessage';
import { useBudget } from '../hooks/useBudget';

export default function ExpenseForm() {
    const [expense, setExpense] = useState<DraftExpense>({
        amount: 0,
        expenseName: '',
        category: '',
        date: new Date()
    });
    const [error, setError] = useState('');
    const { state, dispatch, availableBudget } = useBudget();
    const { editingId, expenses } = state;
    const isEditing = (editingId !== '');
    const [editingExpenseAmount, seteditingExpenseAmount] = useState(0);

    useEffect(() => {
        if (isEditing) {
            const editingExpense = expenses.find(e => e.id == editingId);
            if (editingExpense) {
                setExpense(editingExpense);
                seteditingExpenseAmount(editingExpense.amount)
            };
        } else {
            restartForm()
        }
    }, [editingId])


    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        const isNumberField = ['amount'].includes(name);
        setExpense({
            ...expense,
            [name]: (isNumberField) ? +value : value
        });
    }

    const handleChangeDate = (value: Value) => {
        setExpense({
            ...expense,
            date: value
        });
    }

    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        const values = Object.values(expense);

        // Validar
        if (values.includes('') || values.includes(null) || values.includes(0)) {
            setError('Todos los campos son obligatorios.');
            return;
        }

        if ((expense.amount - editingExpenseAmount) > availableBudget) {
            setError(`Este gasto excede el presupuesto.`);
            return;
        }
        // Agregar o editar gasto
        if (isEditing)
            dispatch({ type: 'update-expense', payload: { id: editingId, expense } });
        else
            dispatch({ type: 'add-expense', payload: { expense } });

        restartForm();
        // Reiniciar Errores
        setError('');
    }

    const restartForm = () => {
        setExpense({
            amount: 0,
            expenseName: '',
            category: '',
            date: new Date()
        });
    }

    return (
        <form className='space-y-5' onSubmit={handleSubmit}>
            <legend className='upeercase text-center text-2xl font-black border-b-4 border-blue-500 py-2'>
                {isEditing ? 'Editar Gasto' : 'Nuevo Gasto'}
            </legend>

            {error && <ErrorMessage>{error}</ErrorMessage>}

            <div className='flex flex-col gap-2'>
                <label
                    htmlFor='expenseName'
                    className="text-xl">
                    Nombre Gasto:
                </label>
                <input
                    type='text'
                    id='expenseName'
                    placeholder='Escribe un nombre'
                    className='bg-slate-100 p-2'
                    name='expenseName'
                    value={expense.expenseName}
                    onChange={handleInputChange}
                />
            </div>

            <div className='flex flex-col gap-2'>
                <label
                    htmlFor='amount'
                    className="text-xl">
                    Cantidad:
                </label>
                <input
                    type='number'
                    id='amount'
                    placeholder='Ej: 300'
                    className='bg-slate-100 p-2'
                    name='amount'
                    value={expense.amount === 0 ? '' : expense.amount}
                    onChange={handleInputChange}
                />
            </div>

            <div className='flex flex-col gap-2'>
                <label
                    htmlFor='category'
                    className="text-xl">
                    Categoría:
                </label>
                <select
                    id='category'
                    className='bg-slate-100 p-2'
                    name='category'
                    value={expense.category}
                    onChange={handleInputChange}
                >
                    <option value="">-- Seleccione una categoría--</option>
                    {categories.map(cat => (
                        <option
                            key={cat.id}
                            value={cat.id}>
                            {cat.name}
                        </option>
                    ))}
                </select>
            </div>

            <div className='flex flex-col gap-2'>
                <label
                    htmlFor='date'
                    className="text-xl">
                    Fecha Gasto:
                </label>
                <DatePicker
                    id='date'
                    className='bg-slate-100 p-2 border-0'
                    value={expense.date}
                    onChange={handleChangeDate}
                />
            </div>

            <input
                type='submit'
                className='bg-blue-600 cursor-pointer w-full p-2 text-white uppercase font-bold rounded-lg'
                value={isEditing ? 'Guardar Cambios' : 'Guardar Gasto'}
            />
        </form>
    )
}
