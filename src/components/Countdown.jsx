import { useEffect, useState } from "react"

function Countdown(props) {

    const [timeLeft, setTimeLeft] = useState({
        Days: "00",
        Hours: "00",
        Minutes: "00",
        Seconds: "00",
    })

    useEffect(()=>{
        const targetTime = new Date('jun 6, 2026 00:00:00').getTime()
        const timer = setInterval(()=>{
            const currentTime = new Date().getTime();
            const distance = targetTime - currentTime;

            if(distance < 0 ){
                clearInterval(timer);
                return;
            }
            const days = Math.floor(distance / (1000 * 60 * 60 * 24 ));
            const hours = Math.floor(distance / (1000 * 60 * 60 ) % 24 );
            const minutes = Math.floor(distance / (1000 * 60  ) % 60 );
            const seconds = Math.floor((distance / 1000) % 60 );

            setTimeLeft({
                Days: days < 10 ? `0${days}` : days ,
                Hours: hours < 10 ? `0${hours}` : hours ,
                Minutes: minutes < 10 ? `0${minutes}` : minutes ,
                Seconds: seconds < 10 ? `0${seconds}` : seconds ,
            })
        },1000)

        return ()=> clearInterval(timer);

    },[])
    return (
        <section className="countdown flex items-center justify-center flex-col mt-4" {...props}>
            <h2 className="text-3xl f-bold" style={{ color: "var(--text-h)" }}> Until We Say I Do </h2>
            <div className="timebox flex justify-between items-center mt-4 gap-2">
                <div className="time">
                    <h2 id="days">{timeLeft.Days}</h2>
                    <p>Days</p>
                </div>
                <div className="time">
                    <h2 id="hours">{timeLeft.Hours}</h2>
                    <p>Hours</p>
                </div>
                <div className="time">
                    <h2 id="minutes">{timeLeft.Minutes}</h2>
                    <p>Minutes</p>
                </div>
                <div className="time">
                    <h2 id="seconds">{timeLeft.Seconds}</h2>
                    <p>Seconds</p>
                </div>
            </div>
        </section>
    )
}

export default Countdown