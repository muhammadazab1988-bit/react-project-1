export default function Section2() {
  return (
    <>
      <section id="section2" className=" container">
        <h3 className="p-3">Related Products</h3>
        <div className=" d-flex flex-row gap-4 justify-content-center">
          <div id="card" className=" d-flex flex-column gap-3">
            <img
              src="./imgs/Iphone 14 pro 1.png"
              className="card-img-top"
              alt="..."
            ></img>
            <div className="card-body">
              <h5>Apple iPhone 14 Pro 512GB Gold (MQ233)</h5>
              <h6 className="card-text">$1437</h6>
              <button className="btn btn-dark col-12">Add To Cart</button>
            </div>
          </div>
          <div id="card" className=" d-flex flex-column gap-3">
            <img
              id="smallPhone"
              src="./imgs/phone.png"
              className="card-img-top"
              alt="..."
            ></img>
            <div className="card-body">
              <h5>Apple iPhone 11 128GB White (MQ233)</h5>
              <h6 className="card-text">$510</h6>
              <button className="btn btn-dark col-12">Add To Cart</button>
            </div>
          </div>
          <div id="card" className=" d-flex flex-column gap-3">
            <img
              id="smallPhone"
              src="./imgs/2810bda453b36ff0f38273114792cac122ad7fd4.png"
              className="card-img-top"
              alt="..."
            ></img>
            <div className="card-body">
              <h5>Apple iPhone 11 128GB White (MQ233)</h5>
              <h6 className="card-text">$550</h6>
              <button className="btn btn-dark col-12">Add To Cart</button>
            </div>
          </div>
          <div id="card" className=" d-flex flex-column gap-3">
            <img
              id="smallPhone"
              src="./imgs/2810bda453b36ff0f38273114792cac122ad7fd4.png"
              className="card-img-top"
              alt="..."
            ></img>
            <div className="card-body">
              <h5>Apple iPhone 11 128GB White (MQ233)</h5>
              <h6 className="card-text">$550</h6>
              <button className="btn btn-dark col-12">Add To Cart</button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
