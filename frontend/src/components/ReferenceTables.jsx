import React from 'react';
import LinkTable from './LinkTable';

export default function ReferenceTables({ tables }) {
  return tables.map((table) => (
    <div key={table.id} id={table.id} className="ref-table-block">
      <h3 className="ref-table-title">{table.title}</h3>
      {table.wrap ? (
        <>
          <p className="ref-table-lead">{table.caption}</p>
          <LinkTable label={table.title} columns={table.columns} rows={table.rows} note={table.note} />
        </>
      ) : (
        <>
          <div className="ref-table-scroll" tabIndex={0} role="region" aria-label={table.title}>
            <table className="ref-table">
              <caption>{table.caption}</caption>
              <thead>
                <tr>{table.columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr>
              </thead>
              <tbody>
                {table.rows.map((row, rowIndex) => (
                  <tr key={rowIndex}>
                    <th scope="row">{row[0]}</th>
                    {row.slice(1).map((cell, index) => <td key={index}>{cell}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="ref-table-note">{table.note}</p>
        </>
      )}
    </div>
  ));
}
