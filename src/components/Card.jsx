function Card(props)
{
    console.log(props)
    return(
        <>
        <div className="box">
            <h1>{props.name}</h1>
            <img src={props.image}/>
            
        </div>
        </>
    )
}
export default Card;