import '../App.css'
import { useState } from 'react';
import { useReactTable, getCoreRowModel, flexRender } from '@tanstack/react-table';
import MOCK_DATA from '../assets/MOCK_DATA.json';

function ProfesoresEliminados(){

    const [scrolled, setScrolled] = useState(false);

    const handleScroll = (e) => {
        setScrolled(e.target.scrollTop > 0);
    };

    const columns = [
        {
            header: "Nombre",
            accessorKey: 'nombre'
        },
        {
            header: "Estado Laboral",
            accessorKey: 'estado_laboral'
        }
    ]

    const tabla = useReactTable({
        data: MOCK_DATA,
        columns,
        getCoreRowModel: getCoreRowModel(), 
    });


    return(
        <div>
            <div className='tablaCon'>
            <div className='scroll' onScroll={handleScroll}>
            <table className={scrolled ? "scrolled" : ""}>
                <thead>
                    {tabla.getHeaderGroups().map((headerGroup) => (
                        <tr key={headerGroup.id}>
                            {headerGroup.headers.map((header) => (
                                <th key={header.id}>
                                    {flexRender(header.column.columnDef.header, header.getContext())}
                                </th>
                            ))}
                        </tr>
                    ))}
                </thead>
                <tbody>
                    {tabla.getRowModel().rows.map((row) => (
                        <tr key={row.id}>
                            {row.getVisibleCells().map((cell) => (
                                <td key={cell.id}>
                                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
            </div>
            </div>
        </div>
    );
}

export default ProfesoresEliminados