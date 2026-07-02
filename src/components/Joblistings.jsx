//import React from 'react'
//import jobs from '../jobs.json';
import ListingJob from './ListingJob';
import { useState, useEffect } from 'react';
import Spinner from './Spinner';


const Joblistings = ({ isHome = false}) => {
    const [jobs, setJobs] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchJobs = async () => {
          const apiUrl = '/api/jobs';
          try{
            const res = await fetch(apiUrl)
            const data = await res.json()
            setJobs( isHome? data.slice(0,3) : data)
        } catch(error) {
          console.log('Error fetching data', error)
        }finally {
          setLoading(false)
        }
        }
        fetchJobs()
      } , [isHome]);

  return (
    <>
      {/* <!-- Browse Jobs --> */}
     <section className="bg-blue-50 px-4 py-10">
       <div className="container-xl lg:container m-auto">
         <h2 className="text-3xl font-bold text-indigo-500 mb-6 text-center">
           {isHome ? "Recent Jobs" : "Browse Jobs"}
         </h2>
          {loading ? (
            <Spinner loading ={loading} />
          ) : (

         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {jobs.map((job) => (
                <ListingJob 
                 key={ job.id }job ={ job } />
                    
            ))}
        </div>

            )}
         </div>
     </section>
   
        </>
  )
}

export default Joblistings;