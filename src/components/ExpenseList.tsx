import { useBudget } from '../hooks/useBudget'
import ExpenseDetail from './ExpenseDetail';

export default function ExpenseList() {
    const { state } = useBudget();
    const { expenses, currentCategory } = state;

    const filteredExpenses = currentCategory
        ? expenses.filter(e => e.category === currentCategory)
        : expenses;

    const isListEmpty = expenses.length === 0;
    const isFilterEmpty = filteredExpenses.length === 0;

    return (
        <div className='mt-10 bg-white shadow-lg rounded-lg p-10'>
            {isListEmpty ? (
                <p className='text-gray-600 text-2xl font-bold text-center'>No hay gastos aún</p>
            ) : (isFilterEmpty) ? (
                <p className='text-gray-600 text-2xl font-bold text-center'>No hay gastos en esta categoría</p>
            ) : (
                <>
                    <p className='text-gray-600 text-2xl font-bold text-center my-5'>Listado de Gastos</p>
                    {filteredExpenses.map(exp => (
                        <ExpenseDetail
                            key={exp.id}
                            expense={exp}
                        />
                    ))}
                </>
            )}
        </div>
    )
}
