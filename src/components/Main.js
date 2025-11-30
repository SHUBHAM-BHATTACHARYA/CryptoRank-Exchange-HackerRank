import React, { useState } from "react";
import Table from "./Table";

function Main() {
  const [availableBalance, setAvailableBalance] = useState(17042.67)
  const [inputBalance, setInputBalance] = useState("")
  const [invalidCoins, setInvalidCoins] = useState("")
  const [error, setError] = useState("")

  const handleInputchange = (e) =>{
    //console.log("test")
    const {name, value} = e.target
    setInputBalance(value)
    setError("")
    setInvalidCoins("")
    if(value===""){
      setError("Amount cannot be empty")
      setInvalidCoins("")
    }
    else if(value > availableBalance){
      setError("Amount cannot exceed the available balance")
      setInvalidCoins("n/a")
    }else if(value < 0.01){
      setError("Amount cannot be less than $0.01")
      setInvalidCoins("n/a")
    }
  }
  //console.log(inputBalance)
  return (
    <div className="layout-column align-items-center mx-auto">
      <h1>CryptoRank Exchange</h1>
      <section>
        <div className="card-text layout-column align-items-center mt-12 px-8 flex text-center">
          <label>
            I want to exchange $ <input className="w-10" data-testid="amount-input" required type="number" placeholder="USD" value={inputBalance} onChange={handleInputchange}/> of my $
            <span>17042.67</span>:
          </label>
          {error!==""&&(<p data-testid="error" className="form-hint error-text mt-3 pl-0 ml-0">
            {error}
          </p>)}
          {/* The errors can be Amount cannot be empty /be less than $0.01/exceed the available balance */}
        </div>
      </section>
      <Table inputBalance={inputBalance} invalidCoins={invalidCoins}/>
    </div>
  );
}

export default Main;
