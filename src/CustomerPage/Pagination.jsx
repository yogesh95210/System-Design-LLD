import React from 'react';
import './Pagination.css';

function Pagination({onPageChange,currentPage,totalPages}) {
   // console.log("onPageChange",onPageChange)
   // console.log("currentPage",currentPage)
   // console.log("totalPages",totalPages)

   const handlePrevious= ()=>{
   if(currentPage>1){
    onPageChange(currentPage-1)
   }
   }

   const handleNext= ()=>{
    if(currentPage<totalPages){
        onPageChange(currentPage+1)
    }
   }

   // show only current, previous and next page numbers

   const visiblePage= []
   if(currentPage>1){
    visiblePage.push(currentPage-1)
   }
   visiblePage.push(currentPage)
   if(currentPage<totalPages){
    visiblePage.push(currentPage+1)
   }
  return (
    <div className="pagination">
      <button className="pagination__button"
      onClick={handlePrevious}
       disabled ={currentPage===1}>
        Previous
      </button>
      
      
        {/* Array.from({length: totalPages},(_, index)=>{
            const pageNumber= index+1;
             return (
                <button
                key={pageNumber}
                className={`pagination__button ${ currentPage === pageNumber ? 'pagination__button--active' : '' }`}
                onClick={()=>onPageChange(pageNumber)}
                >
                {pageNumber}
                </button>
             )
        }) */}

        {visiblePage.map((pageNumber)=>(
            <button
            key= {pageNumber}
            className={`pagination__button ${ currentPage === pageNumber ? 'pagination__button--active' : '' }`}
            onClick={()=>onPageChange(pageNumber)}
            >
            {pageNumber}
            </button>
        ))
        }
      

      <button className="pagination__button"
      onClick={handleNext}
      disabled={currentPage===totalPages}>
        Next
      </button>
    </div>
  );
}

export default Pagination;