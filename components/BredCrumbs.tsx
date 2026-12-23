 const BredCrumbs = ({ path}:{path:string}) => {
   return <section className="py-5">

     <h3 className="text-sm font-thin text-gray-500">home &gt; <span className="text-gray-900">{ path }</span></h3>
   </section>
 }

export default BredCrumbs;
