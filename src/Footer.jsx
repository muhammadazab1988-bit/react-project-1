export default function Footer() {
  return (
    <>
      <footer>
        <div className=" container h-100 d-flex flex-row">
          <div className="col-6 d-flex flex-column gap-5 h-100 ">
            <img id="footerImage" src="./imgs/-footer.png" alt="" />
            <p>
              We are a residential interior design firm located in Portland. Our
              boutique-studio offers more than
            </p>
            <div className=" gap-5">
              <img src="./imgs/Social Icons.png" alt="" />
            </div>
          </div>
          <div className="col-4">
            <ul>
              <h3>Services</h3>
              <li>Bonus program</li>
              <li>Gift cards</li>
              <li>Credit and payment</li>
              <li>Service contracts</li>
              <li>Non-cash account</li>
              <li>Payment</li>
            </ul>
          </div>
          <div className="col-4">
            <ul>
              <h3>Assistance to the buyer</h3>
              <li>Find an order</li>
              <li>Terms of delivery</li>
              <li>Exchange and return of goods</li>
              <li>Guarantee</li>
              <li>Frequently asked questions</li>
              <li>Terms of use of the site</li>
            </ul>
          </div>
        </div>
      </footer>
    </>
  );
}
