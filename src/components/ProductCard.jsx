function ProductCard({ title, price, imageURL }) {
  return (
    <div style={styles.card}>
      <img src={imageURL} alt={title} style={styles.image} />
      <h3>{title}</h3>
      <p>${price}</p>
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ccc",
    padding: "16px",
    width: "200px",
    textAlign: "center"
  },
  image: {
    width: "100%",
    height: "120px",
    objectFit: "cover"
  }
};

export default ProductCard;
