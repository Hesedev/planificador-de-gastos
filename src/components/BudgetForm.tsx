import { useMemo, useState } from "react"
import { useBudget } from "../hooks/useBudget";

export default function BudgetForm() {
    const [budget, setBudget] = useState<number | null>(null);
    const { dispatch } = useBudget();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setBudget(e.target.valueAsNumber);
    };

    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        dispatch({ type: 'add-budget', payload: { budget: budget ?? 0 } });
    };

    const isNotValid = useMemo(() => {
        return budget == null ||
            isNaN(budget) ||
            budget <= 0 ||
            budget == undefined;
    }, [budget]);

    return (
        <form className='space-y-5' onSubmit={handleSubmit}>
            <div className="flex flex-col space-y-5">
                <label htmlFor="budget" className="text-4xl text-blue-600 font-bold text-center">
                    Definir Presupuesto
                </label>
                <input
                    id="budget"
                    name="budget"
                    type="number"
                    placeholder="Define tu presupuesto"
                    className="w-full bg-white border border-gray-200 p-2"
                    value={budget ?? ''}
                    onChange={handleChange}
                />
            </div>

            <input
                type="submit"
                value="Definir Presupuesto"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white p-2 font-black cursor-pointer uppercase disabled:opacity-50"
                disabled={isNotValid}
            />
        </form>
    )
}
