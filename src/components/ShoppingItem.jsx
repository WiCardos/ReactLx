export default function ShoppingItem({ item, quantidade }) {
  return (
    <div className="c-card m-2 p-3 rounded d-flex flex-column align-items-center text-center h-100">
      <h3>{item}</h3>
      <h6>{quantidade}</h6>
    </div>
  )
}
