export const BasicTypes = () => {

    const name: string = 'Josué';
    const age = 30;
    const isActive = true;

    const proyectos: string[] = [
        'ERP del hobby',
        'Sitema de ventas',
        'ECOMERCE'
    ]
    return (
        <div>
            <h1>Principal</h1>
            {name}-{age}-{isActive ? 'active' : 'false'}
            <div>
                {proyectos.map(proyecto =>
                    <li key={proyecto}>
                        {proyecto}
                    </li>)}
            </div>
        </div>

    )
}

export default BasicTypes