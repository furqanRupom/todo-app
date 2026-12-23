export default async function TodoDetails({ params }: { patams: Promise<{ id: string }> }) {
  const {id} = await  params
  return <h3 className="text-4xl font-bold">

    {id}

 </h3>
}
