import React from 'react'

const DataFile = () => {
    const queryParam = new URLSearchParams(window.location.search);
    const name = queryParam.get('name');
    const regno = queryParam.get('regno');
  return (
    <div>
     <p> this is data file</p>
     <p>Name: {name}</p>
     <p>Reg no: {regno}</p>
    </div>
  )
}

export default DataFile
