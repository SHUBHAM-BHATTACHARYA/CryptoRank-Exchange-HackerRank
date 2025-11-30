import React from "react";
import { cryptocurrencyList } from "../cryptocurrency-list";

function Table({inputBalance, invalidCoins}) {
  console.log(inputBalance)
  return (
    <div className="card card-text mt-10 mx-4">
      <table className="mb-0">
        <thead>
          <tr>
            <th>Cryptocurrency</th>
            <th>Exchange Rate</th>
            <th>Number of Coins</th>
          </tr>
        </thead>
        <tbody data-testid="exchange-data">
          {cryptocurrencyList.map((cryptocurrency)=>{
            return(
            <tr>
              <td>{cryptocurrency.name}</td>
              <td>1 USD = {cryptocurrency.rate} {cryptocurrency.code}</td>
              <td>{inputBalance===""?0.00000000.toFixed(8):invalidCoins!==""?invalidCoins:(inputBalance*cryptocurrency.rate).toFixed(8)}</td>
          </tr>
          )})}
        </tbody>
      </table>
    </div>
  );
}

export default Table;
