function Envelope() {
  return (
    <div className="envelope relative flex items-center justify-center mt-4">
        <div className="back w-[200px] h-[150px] bg-[var(--border)]"></div>
        <div className="letter absolute w-[180px] h-[130px] bg-[#fff] flex items-center justify-center text-center">
            <div className="text">
                <h2 className="text-2xl f-bold" style={{ color: "var(--text-h)" }}> We Are Getting Married!❤️ </h2>
            </div>
        </div>
        <div className="front"></div>
        <div className="top"></div>
    </div>
  )
}

export default Envelope;