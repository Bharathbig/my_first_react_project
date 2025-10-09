import React from 'react';
import Cat2 from '../Images/Cat 2.jpg';
import Cat5 from '../Images/Cat 5.jpg';
import Cat8 from '../Images/Cat 8.jpg';

function Cards() {
  return (
    <div className="container my-3">
      <div className="row">
        {/* First card */}
        <div className="col-auto">
          <div className="card" style={{ width: '15rem' }}>
            <img className="card-img-top" src={Cat2} alt="Card image cap" />
            <div className="card-body">
              <h5 className="card-title">Card title</h5>
              <p className="card-text">
                Some quick example text to build on the card title and make up the bulk of the card's content.
              </p>
              <a href="#" className="btn btn-primary">
                Go somewhere
              </a>
            </div>
          </div>
        </div>

        {/* Second card */}
        <div className="col-auto">
          <div className="card" style={{ width: '15rem' }}>
            <img className="card-img-top" src={Cat5} alt="Card image cap" />
            <div className="card-body">
              <h5 className="card-title">Card title</h5>
              <p className="card-text">
                Some quick example text to build on the card title and make up the bulk of the card's content.
              </p>
              <a href="#" className="btn btn-primary">
                Go somewhere
              </a>
            </div>
          </div>
        </div>

        {/* Third card */}
        <div className="col-auto">
          <div className="card" style={{ width: '15rem' }}>
            <img className="card-img-top" src={Cat8} alt="Card image cap" />
            <div className="card-body">
              <h5 className="card-title">Card title</h5>
              <p className="card-text">
                Some quick example text to build on the card title and make up the bulk of the card's content.
              </p>
              <a href="#" className="btn btn-primary">
                Go somewhere
              </a>
            </div>
          </div>
        </div>  
          </div>
    </div>
  );
}

export default Cards;
