export default function MainSection() {
  return (
    <>
      <section className="border">
        <div className="container justify-content-between align-items-center">
          <div className="row gx-5">
            <div className="col-6">
              <div className="p-3">
                <img id="phoneImage" src="./imgs/phone.png" alt="" />
              </div>
            </div>
            <div className="col-6">
              <div className="p-5">
                <h1>Apple iPhone 14 Pro Max</h1>
                <div className="d-flex flex-row gap-4 align-items-center">
                  <h2>$1399</h2>
                  <h4>$1499</h4>
                </div>
              </div>
              <div className="p-3">
                <p>
                  Enhanced capabilities thanks toan enlarged display of 6.7
                  inchesand work without rechargingthroughout the day.
                  Incredible photosas in weak, yesand in bright lightusing the
                  new systemwith two cameras
                </p>
                <div className="d-flex justify-content-center gap-3 p-5">
                  <button id="leftButton">Add To Wishlist</button>
                  <button id="rightButton" className=" btn btn-dark">
                    Add To Cart
                  </button>
                </div>
                <div id="lower">
                  <img src="./imgs/lower-Icons.png" alt="" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
