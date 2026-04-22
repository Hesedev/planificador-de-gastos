import { useMemo } from 'react'
import type { Category, Expense } from '../types'
import { formatDate } from '../helpers';
import AmountDisplay from './AmountDisplay';
import { categories } from '../data/categories';
import {
    LeadingActions,
    SwipeableList,
    SwipeableListItem,
    SwipeAction,
    TrailingActions
} from 'react-swipeable-list';
import 'react-swipeable-list/dist/styles.css';
import { useBudget } from '../hooks/useBudget';

type ExpenseDetailProps = {
    expense: Expense
}

export default function ExpenseDetail({ expense }: ExpenseDetailProps) {
    const { id, expenseName, amount, category, date } = expense;
    const { dispatch } = useBudget();

    const categoryInfo: Category = useMemo(() =>
        categories.filter(c => c.id == category)[0]
        , [expense]);

    const leadingActions = () => (
        <LeadingActions>
            <SwipeAction onClick={() => dispatch({ type: 'get-expense-by-id', payload: { id } })}>
                Actualizar
            </SwipeAction>
        </LeadingActions>
    );

    const trailingActions = () => (
        <TrailingActions>
            <SwipeAction
                onClick={() => dispatch({ type: 'remove-expense', payload: { id: id } })}
                destructive={true}
            >
                Eliminar
            </SwipeAction>
        </TrailingActions>
    );

    return (
        <SwipeableList>
            <SwipeableListItem
                maxSwipe={1}
                leadingActions={leadingActions()}
                trailingActions={trailingActions()}
            >
                <div className='bg-white shadow-lg p-5 w-full border-b border-gray-200 flex gap-5 items-center'>
                    <div>
                        <img
                            src={`${import.meta.env.BASE_URL}icono_${categoryInfo.icon}.svg`}
                            alt='icono gasto'
                            className='w-20'
                        />

                    </div>

                    <div className='flex-1 space-y-2'>
                        <p className='text-sm font-bold uppercase text-slate-500'>{categoryInfo.name}</p>
                        <p>{expenseName}</p>
                        <p className='text-slate-600 text-sm'>
                            {formatDate(date!.toString())}
                        </p>
                        <AmountDisplay amount={amount} />
                    </div>
                </div>
            </SwipeableListItem>
        </SwipeableList>
    )
}
