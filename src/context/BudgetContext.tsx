import { useReducer, createContext, type ActionDispatch, type ReactNode, useMemo } from "react";
import { budgetReducer, initialState, type BudgetActions, type BudgetState } from "../reducers/budget-reducer";

// Declaración de Tipos
type BudgetContextProps = {
    state: BudgetState,
    dispatch: ActionDispatch<[action: BudgetActions]>,
    spentBudget: number,
    availableBudget: number
}

type BudgetProviderProps = {
    children: ReactNode
}

// Creación de Contexto: Nos permite envolver nuestro provider 
// para que toda la app tenga acceso al useReducer.
export const BudgetConext = createContext<BudgetContextProps>(null!);

// Creación de Provider: Nos sirve para declarar nuestro useReducer, 
// y devolver el contexto en forma de componente.
export const BudgetProvider = ({ children }: BudgetProviderProps) => {
    // usereducer toma dos parametros:
    // 1. El reducer
    // 2. El estado inicial
    const [state, dispatch] = useReducer(budgetReducer, initialState);

    const spentBudget = useMemo(() => {
        return state.expenses.reduce((total, expense) => total + expense.amount, 0)
    }, [state.expenses])

    const availableBudget = state.budget - spentBudget;

    // Aquí es donde se enlazan el contexto y el provider
    return (
        // BudgetConext.Provider envuelve toda la aplicación
        // y garantiza que se pueda acceder al estado y su 
        // dispatch desde cualquier elemento de React
        <BudgetConext.Provider
            value={{
                state,
                dispatch,
                spentBudget,
                availableBudget
            }}>
            {children}
        </BudgetConext.Provider>
    );
}