import { useState, useEffect } from "react";

// http://localhost:3000/api/aves

function Aves() {
    const [aves, setAves] = useState([]);

    useEffect(() => {
        getAves();
    }, []);

    async function getAves() {
        await fetch("http://localhost:3000/api/aves", {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
        }).then((response) => response.json()).then((data) => {
            console.log(data);
            setAves(data);
        });
    }

    return (
        <div className="Aves">
            <h1>Aves</h1>
            <table>
                <thead>
                    <tr>
                        <th>Nombre</th>
                        <th>Especie</th>
                        <th>Estado</th>
                    </tr>
                </thead>
                <tbody>
                    {aves.map((ave) => (
                        <tr key={ave.id}>
                            <td>{ave.nombre}</td>
                            <td>{ave.especie}</td>
                            <td>{ave.estado}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Aves;