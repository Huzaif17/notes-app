import React, { useState } from 'react'

const App = () => {

  const [tittle, setTittle] = useState('')
  const [details, setDetails] = useState('')


  const [task, setTask] = useState([])


  const submitHandler = (e) => {
    e.preventDefault()

    const copyTask = [...task];

    copyTask.push({ tittle, details })

    setTask(copyTask)


    // console.log(tittle);
    // console.log(details);


    setTittle('')
    setDetails('')
  }

  const deleteNote = (idx) => {
    const copyTask = [...task];

    // console.log(copyTask[idx]);

    copyTask.splice(idx, 1)
    setTask(copyTask)
  }


  return (
    <div className="min-h-screen bg-[#111827] flex flex-col lg:flex-row">

      <div className="w-full lg:w-1/2 flex p-10">
        <div className="">

          <h1 className="text-center text-white text-3xl sm:text-4xl font-bold tracking-[6px] mb-6">
            Add Notes
          </h1>

          <div className="bg-[#1b2232] border border-gray-700 rounded-3xl p-5 shadow-xl">
            <form onSubmit={function (e) {
              submitHandler(e)
            }}
              className='space-y-4'>

              <input
                type="text"
                placeholder="Title"
                className="w-full bg-[#111827] text-white border border-gray-600 rounded-xl px-4 py-3 outline-none focus:border-cyan-400 transition"
                value={tittle}
                onChange={(e) => {
                  setTittle(e.target.value);
                }}
              />

              <textarea
                rows="5"
                placeholder="Enter details..."
                className="w-full bg-[#111827] text-white border border-gray-600 rounded-xl px-4 py-3 outline-none resize-none focus:border-cyan-400 transition"
                value={details}
                onChange={(e) => {
                  setDetails(e.target.value);
                }}
              />

              <button
                className="w-full bg-cyan-400  active:scale-95 hover:bg-cyan-300 text-black font-bold py-3 rounded-xl transition-all duration-300 shadow-[0_0_15px_rgba(34,211,238,0.5)]">
                ADD NOTE
              </button>

            </form>
          </div>
        </div>

      </div>

      <div className="lg:w-1/2 lg:border-l-2 p-9">

        <h1 className='text-3xl text-white font-bold'>
          Recent Notes
        </h1>

        <div className='flex flex-wrap gap-5 overflow-auto h-full bg-cover'>


          {/* bg-[url("https://plus.unsplash.com/premium_vector-1771030622697-0e747b356335?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")] */}



          {task.map(function (elem, idx) {
            return <div key={idx} className=" relative h-52 w-40 border felx flex-col justify-between items-start text-black p-4  rounded-2xl mt-14 bg-[url('https://plus.unsplash.com/premium_vector-1771262547050-4401d968a66b?q=80&w=404&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')]">

              <h3 className='leading-tight text-xl overflow-hidden font-bold'>{elem.tittle}</h3>
              <p className='mt-2 leading-tight font-medium text-black'>{elem.details}</p>

              <button onClick={() => {
                deleteNote(idx)
              }} className='w-full cursor-pointer active:scale-95 text-white bg-red-600 rounded py-1 text font-bold mt-20'>Delete</button>
            </div>
          })}

        </div>
      </div>

    </div >
  )
}

export default App