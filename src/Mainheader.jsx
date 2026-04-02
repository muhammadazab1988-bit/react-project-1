export default function Mainheader() {
  return (
    <>
      <header className="border">
        <div className="container d-flex flex-row justify-content-between p-3 align-items-center ">
          <img id="logoImage" src="./imgs/Logo.png" />
          <span class="placeholder  shadow-lg col-3 bg-white">Search</span>

          <nav className="col-4 d-flex gap-5 ">
            <a id="home">Home</a>
            <a>About</a>
            <a>Contact Us</a>
            <a>Blog</a>
          </nav>
          <div><img src="./imgs/Icons.png" alt="" /></div>
        </div>
      </header>
    </>
  );
}
