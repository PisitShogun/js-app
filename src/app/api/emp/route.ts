export async function GET(request: Request ,response: Response) {
    const data = [{ 'name' : 'john' , 'age' : 18 },
        {'name':'jack' , 'age':19}]


    return Response.json(data)
}
