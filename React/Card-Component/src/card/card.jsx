import img from '../assets/img.webp'

function Card(){

    return(
        <div>
        <img src={img} alt="img" />
        <h2> Crochet</h2>
        <p> My cozy crochet project</p>
        </div>
    );
}
export default Card;