function Card({title, value, description, color, icon: Icon}) {

  return (
    <div className="flex w-full flex-1 h-auto bg-white border border-[#E9E9E9] shadow-md max-[426px]:p-2 p-3 rounded-xl sm:gap-5 ">
        <div className="flex w-full flex-col gap-1 pl-2">
            <p className="text-[#111] max-[426px]:text-[10pt]">{title}</p>
            <p className="text-[#111] font-bold text-3xl min-[426px]:text-3xl sm:text-5xl">{value}</p>
            <p className="text-[#656565] text-xs sm:text-sm">{description}</p>
        </div>
        <div className={`flex items-center justify-center size-10 max-[426px]:size-7 sm:size-15 shrink-0 ${color} rounded-xl`}>
            <Icon className="max-[426px]:size-4" size={24}  />
        </div>
    </div>
    )
}

export default Card