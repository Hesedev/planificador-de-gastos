import type { Category, DraftExpense, Expense } from "../types"
import { v4 as uuidv4 } from 'uuid';

export type BudgetActions =
    { type: 'add-budget', payload: { budget: number } } |
    { type: 'toggle-modal' } |
    { type: 'add-expense', payload: { expense: DraftExpense } } |
    { type: 'remove-expense', payload: { id: Expense['id'] } } |
    { type: 'get-expense-by-id', payload: { id: Expense['id'] } } |
    { type: 'update-expense', payload: { id: Expense['id'], expense: DraftExpense } } |
    { type: 'add-category-filter', payload: { id: Category['id'] } } |
    { type: 'reset-app' };


export type BudgetState = {
    budget: number,
    modal: boolean,
    expenses: Expense[],
    editingId: Expense['id'],
    currentCategory: Category['id']
}

const getLocalStorageBudget = (): number => {
    const localStorageBudget = localStorage.getItem('budget');
    return localStorageBudget ? +localStorageBudget : 0;
}

const getLocalStorageExpenses = (): Expense[] => {
    const localStorageExpenses = localStorage.getItem('expenses');
    return localStorageExpenses ? JSON.parse(localStorageExpenses) : [];
}

export const initialState: BudgetState = {
    budget: getLocalStorageBudget(),
    modal: false,
    expenses: getLocalStorageExpenses(),
    editingId: '',
    currentCategory: ''
}


const createExpense = (draftExpense: DraftExpense): Expense => {
    // const id = crypto.randomUUID(); - Manera Nativa de hacer ID Random
    return {
        ...draftExpense,
        id: uuidv4()
    }
}

const getUpdatedExpense = (existingId: string, draftExpense: DraftExpense): Expense => {
    return {
        ...draftExpense,
        id: existingId
    }
}

export const budgetReducer = (
    state: BudgetState = initialState,
    action: BudgetActions
): BudgetState => {

    switch (action.type) {
        case 'add-budget':
            return {
                ...state,
                budget: action.payload.budget
            }
        case 'toggle-modal':
            return {
                ...state,
                modal: !state.modal
            }
        case 'add-expense':
            const newExpense = createExpense(action.payload.expense)
            return {
                ...state,
                expenses: [...state.expenses, newExpense],
                modal: false
            }
        case 'remove-expense':
            return {
                ...state,
                expenses: state.expenses.filter(e => e.id !== action.payload.id)
            }
        case 'get-expense-by-id':
            return {
                ...state,
                editingId: action.payload.id,
                modal: true,
            }
        case 'update-expense':
            return {
                ...state,
                expenses: state.expenses.map(e => (e.id === action.payload.id)
                    ? getUpdatedExpense(e.id, action.payload.expense)
                    : e),
                editingId: '',
                modal: false
            }
        case 'add-category-filter':
            return {
                ...state,
                currentCategory: action.payload.id
            }
        case 'reset-app':
            return {
                ...state,
                budget: 0,
                expenses: []
            }
        default:
            return state;
    }
}