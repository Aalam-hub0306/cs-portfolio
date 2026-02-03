const Team = () => {
  return (
    <section id="team" className='py-20'>
      <div className='container'>
        <h2 className='text-3xl font-bold mb-10'>Our Team</h2>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
          <div className='p-6 bg-lightblue rounded-lg text-center'>
            <h3 className='font-bold'>Team Member 1</h3>
            <p>Position/Role</p>
          </div>
          {/* Add more team members */}
        </div>
      </div>
    </section>
  )
}

export default Team