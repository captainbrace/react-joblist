//import React from 'react'
import { 
  RouterProvider,
  Route,
  createBrowserRouter,
  createRoutesFromElements,
 } from "react-router"

import MainLayout from "./layouts/MainLayout"
import HomePage from "./pages/HomePage"
import JobsPage from "./pages/JobsPage"
import NotFound from "./pages/NotFound"
import PageJob, { jobLoader } from "./pages/PageJob"
import AddJobPage from "./pages/AddJobPage"
import EditJobPage from "./pages/EditJobPage"



const App = () => {

const addJob = (jobData) => {
  console.log(jobData)
}

const deleteJob = async (id) => {
  console.log ('delete', id)
  await fetch(`/api/jobs/${id}`, {
    method: 'DELETE',
    
  })
  return
}

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<MainLayout />}>
      <Route index element={<HomePage />} />
      <Route path='/jobs' element={<JobsPage />}/>
      <Route path='/add-job' element={<AddJobPage addJobSubmit ={addJob} />}/>
      <Route path='/edit-job/:id' element={<EditJobPage updateJobSubmit={addJob}/>} loader = {jobLoader} />
      <Route path='*' element={<NotFound />}/>
      <Route path='/jobs/:id' element={<PageJob  deleteJob ={deleteJob}/>} loader = {jobLoader} />
    </Route>
  )
)

  return ( 
      <RouterProvider router = {router}/> 
 )
}

export default App