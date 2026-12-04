import React from 'react'
import {Helmet} from 'react-helmet'

const PageTitle = ({title}) => {
  return (
    <>
      <h5>React Helmet</h5>
      <Helmet>
        <title>{title}</title>
      </Helmet>
    </>
  )
}

export default PageTitle
