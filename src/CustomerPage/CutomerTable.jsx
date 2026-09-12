import React, { useState } from 'react';
import './CustomerTable.css';
import Pagination from './Pagination';

function CustomerTable({ customers, totalCustomers = customers.length }) {

    const [currentPage,setCurrentPage]= useState(1)
    const pageSize= 5;

    const totalPages= Math.ceil(totalCustomers/pageSize)

    // find first and last index from data for current page
    const startIndex= (currentPage-1)* pageSize
    const endIndex= startIndex+ pageSize
    // display current Data
    const currentTableData= customers.slice(startIndex,endIndex)

    const firstRow= currentTableData.length>0 ? startIndex+1 : 0;
    const lastRow= startIndex+ currentTableData.length


    // pagination

    const handlePageChange= (pageNumber)=>{
        setCurrentPage(pageNumber)
    }
  return (
    <>
    <div className="customer-table-wrapper">
      <table className="customer-table">
        <thead>
          <tr>
            <th>SN</th>
            <th>Customer</th>
            <th>Email</th>
            <th>Status</th>
            <th>Joined At</th>
          </tr>
        </thead>

        <tbody>
          {currentTableData.map((customer, index) => (
            <tr key={customer.id}>
              {/* Serial Number */}
              <td className="customer-table__serial">
                {index+1}
              </td>

              {/* Customer Name */}
              <td>
                <div className="customer-table__name">
                  {customer.name}
                </div>
              </td>

              {/* Email */}
              <td>
                {customer.email}
              </td>

              {/* Status */}
              <td>
                <span
                  className={`customer-table__status customer-table__status--${customer.status.toLowerCase()}`}
                >
                  <span className="customer-table__status-dot" />
                  {customer.status}
                </span>
              </td>

              {/* Joined Date */}
              <td>
                {customer.joinedAt}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
     <p className='customer-table__summary'>Showing rows {firstRow}-{lastRow} of {totalCustomers}</p>
     <Pagination 
     currentPage={currentPage}
     totalPages={totalPages} 
     onPageChange= {handlePageChange}/>
     </>
  );
}

export default CustomerTable;
