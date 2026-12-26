import React from 'react';
import { Link } from 'react-router-dom';
import { productsData } from '../data/productsData';

// A text table whose cells can be product links: give the cell as an array of product slugs.
// On phones each row becomes a labelled block. The roles keep it a table for screen readers.
const cellContent = (cell) => (Array.isArray(cell)
  ? cell.map((slug, index) => (
    <React.Fragment key={slug}>
      {index > 0 && ' or '}
      <Link to={`/product/${slug}`}>{productsData[slug].name}</Link>
    </React.Fragment>
  ))
  : cell);

export default function LinkTable({ label, columns, rows, note }) {
  return (
    <>
      <div className="ref-table-scroll" tabIndex={0} role="region" aria-label={label}>
        <table className="ref-table ref-table-text stack-table" role="table">
          <thead role="rowgroup">
            <tr role="row">{columns.map((column) => <th key={column} scope="col" role="columnheader">{column}</th>)}</tr>
          </thead>
          <tbody role="rowgroup">
            {rows.map((row, rowIndex) => (
              <tr key={rowIndex} role="row">
                <th scope="row" role="rowheader">{cellContent(row[0])}</th>
                {row.slice(1).map((cell, index) => <td key={index} role="cell" data-label={columns[index + 1]}>{cellContent(cell)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {note && <p className="ref-table-note">{note}</p>}
    </>
  );
}
