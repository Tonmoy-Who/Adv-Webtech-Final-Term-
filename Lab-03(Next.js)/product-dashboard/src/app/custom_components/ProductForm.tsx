"use client"
import { useState } from "react"
import Button from "./Button"
import ErrorBox from "./ErrorBox"

export type FormValues = {
    name: string,
    description: string,
    price: string,
    stock: string,
    category: string,
    isActive: boolean
}

export default function ProductForm({ values, submitData, errorMsg }: {
    values: FormValues,
    submitData: (data: FormValues) => Promise<void>,
    errorMsg: string
}) {

    const [formData, setFormData] = useState<FormValues>(values)
    const [saving, setSaving] = useState<boolean>(false)

    const inputStyle = (field: string) => `block w-full border-2 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-brand ${(errorMsg.toLowerCase().includes(field)) ? ("border-red-500") : ("border-gray-300 dark:border-gray-600")}`

    return (
        <form className="flex flex-col gap-3 max-w-md" onSubmit={async (e) => {
            e.preventDefault()
            setSaving(true)
            await submitData(formData)
            setSaving(false)
        }}>
            <ErrorBox message={errorMsg}></ErrorBox>

            <label>Name:
                <input className={inputStyle("name")} type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
            </label>
            <label>Description:
                <input className={inputStyle("description")} type="text" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
            </label>
            <label>Price:
                <input className={inputStyle("price")} type="number" step="0.01" value={formData.price} onChange={(e) => setFormData({ ...formData, price: e.target.value })} />
            </label>
            <label>Stock:
                <input className={inputStyle("stock")} type="number" value={formData.stock} onChange={(e) => setFormData({ ...formData, stock: e.target.value })} />
            </label>
            <label>Category:
                <input className={inputStyle("category")} type="text" value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} />
            </label>
            <label>
                <input type="checkbox" checked={formData.isActive} onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })} /> Active
            </label>

            <Button text="Save" type="submit" disabled={saving}></Button>
        </form>
    )
}