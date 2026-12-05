import "./Girl.css";

const Girl = () => {
  return (
    <section id="girl">
      <div className="container">
        <div className="girl">
          <div className="girl-data">
            <h1>
              Ынакпай уулу Келдибек <br /> атындагы орто мектеп
            </h1>
            <p>
              Биздин эң сонун мектеп менен таанышууну <br /> каалагандардын
              бардыгын тосуп алууга <br /> кубанычтабыз!
            </p>
            <img src="/Girl/girl-logo.svg" alt="" />
          </div>
          <img src="/Girl/girl-photo.png" alt="photo" />
        </div>
      </div>
    </section>
  );
};

export default Girl;
