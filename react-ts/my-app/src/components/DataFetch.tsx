import React from 'react'



type DataFetchProps = {
    status: "loading" | "error" |  "success";
}
const DataFetch = ({status}: {status: DataFetchProps} ) => {
    if(status === "loading"){
        return <h2>Data is Loading...</h2>
    }
    else if (status === "error"){
        return <h2>Data Fetch is Failed.</h2>
    }

  return (
    <div>
      <h2>Data is Fetched Successfully.</h2>
    </div>
  )
}

export default DataFetch;
