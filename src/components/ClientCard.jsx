export default function ClientCard({ name, image, text }) {
    return (
        <div className="client-card card-hover">
            <h3 className="client-name">{name}</h3>
            <div className="client-image-box">
                <img className="client-image" src={image} alt="clients of rookiezz solutions" />
            </div>
            <p className="client-text">{text}</p>
        </div>
    );
}