import {link} from 'react-router-dom'
import type { Product } from '../api/api'

interface ProductTableProps {
    products: Product[]
    onDelete: (productId: number) => void
}

function ProductTable({ products, onDelete }: ProductTableProps) {
    return (
        <table className="table-auto w-full border-collapse border border-gray-300">
            <thead>
                <tr>
                    <th className="border border-gray-300 p-2">ID</th>
                    <th className="border border-gray-300 p-2">Nombre</th>
                    
                    <th className="border border-gray-300 p-2">Precio</th>
                    <th className="border border-gray-300 p-2">Acciones</th>
                    <th className="border border-gray-300 p-2">categoria</th>
                    <th className="border border-gray-300 p-2">Stock</th>
                    <th className="border border-gray-300 p-2">Disponibilidad</th>
            </tr>
            </thead>

            <tbody>
                {products.map((product) => (
                    <tr key={product.id}>
                        <td className= "border p-2">{product.id}</td>
                        <td className= "border p-2">{product.name}</td>
                        <td className= "border p-2">{product.price}</td>
                        <td className= "border p-2">{product.stock}</td>
                        <td className= "border p-2">{product.availability}</td>

            <link to={'/products/$ {product.id}'} >ver   </link>

            {"|"}
            <button type="button" onClik = {()=> 
                Eliminar</button>
                
            }


                



            </tbody>
                    