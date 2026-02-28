const StatBox=({percent,label,textColor = "text-black"})=>(
    <div className={`stat-box p-5 rounded-2xl w-80 md:w-56 shadow-xl ${bgColor} ${textColor}`}>
       <h2 className="text-4xl font-black leading-none">{percent}</h2>
        <p className="text-[10px] md:text-xs font-bold uppercase tracking-tighter mt-2 opacity-80">
            {label}
        </p>
    </div>
);
export default StatBox;