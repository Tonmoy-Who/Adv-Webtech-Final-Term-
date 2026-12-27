"use client"
import { useState } from "react"

export type FormValues = {
    name: string,
    description: string,
    price: string,
    stock: string,
    category: string,
    isActive: boolean
}

export default function ProductForm({ values, submitData }: {
    values: FormValues,
    submitData: (data: FormValues) => void
}) {

   

    return (
        
        <form className="p-4 flex flex-col gap-2 max-w-sm" onSubmit={(e) => {
            submitData(formData)
        }}>
            <label>Name:</label>
            <input className="border-2" type="text" defaultValue={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />

            <label>Description:</label>
            
            <input className="border-2" type="text" value={formData.description} onChange={(e) => setFormData({ ...formData, desc: e.target.value })} />

            <label>Price:</label>
            
            <input className="border-2" type="number" step="0.01" value={formData.price} onChange={(e) => setFormData({ price: e.target.value })} />

            <label>Stock:</label>
           
            <input className="border-2" type="number" value={values.stock} onChange={(e) => setFormData({ ...formData, stock: e.target.value })} />

            <label>Category:</label>
            <input className="border-2" type="text" value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} />

            <label>
               
                <input type="checkbox" value={formData.isActive} onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })} /> Active
            </label>

            <input className="border px-2" type="submit" />
        </form>
    )
}