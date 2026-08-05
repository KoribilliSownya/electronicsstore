import {
  useDispatch,
  useSelector
} from "react-redux";

import {
  removeFavorite
} from "../features/favoriteSlice";

function Favorites() {

  const dispatch = useDispatch();

  const favorites = useSelector(
    state => state.favorites
  );

  return (

    <div className="favorites-container">

      <h1 className="page-title">
        Favorite Products
      </h1>

      {
        favorites.length === 0 ? (

          <div className="empty-favorites">

            <h2>
              No Favorite Products
            </h2>

            <p>
              Add products from the
              Products page.
            </p>

          </div>

        ) : (

          <div className="favorites-grid">

            {
              favorites.map(product => (

                <div
                  key={product.id}
                  className="favorite-card"
                >

                  <img
                    src={product.image}
                    alt={product.title}
                  />

                  <div className="favorite-content">

                    <h2>
                      {product.title}
                    </h2>

                    <p>
                      Brand: {product.brand}
                    </p>

                    <p>
                      Category: {product.category}
                    </p>

                    <p>
                      ⭐ {product.rating.rate}
                    </p>

                    <p>
                      💰 ₹{product.price}
                    </p>

                    <button
                      onClick={() =>
                        dispatch(
                          removeFavorite(
                            product.id
                          )
                        )
                      }
                    >
                      Remove
                    </button>

                  </div>

                </div>

              ))
            }

          </div>

        )
      }

    </div>

  );
}

export default Favorites;