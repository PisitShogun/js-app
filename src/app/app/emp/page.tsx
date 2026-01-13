async function getEmps() {
    const res = await fetch(`http://localhost:3001/api/emp`)
    if (!res.ok) {
        throw new Error("cannot fetch data")
    }
    return res.json()
}
export default async function page() {
    const emps = await getEmps()
    return (
        <div>EMP list
            {emps.map((emp: { name: string }, index: number) => (
                <div key={index}> {emp.name} </div>
            ))}
        </div>
    )
}