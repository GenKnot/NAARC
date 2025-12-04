import { Fragment } from "react";

// ======================================================
interface Banner4Props {
  imageName?: string;
  hideShape?: boolean;
  btnColor?: "white" | "primary";
}
// ======================================================

export default function Banner4({ hideShape, imageName = "about12" }: Banner4Props) {
  return (
    <Fragment>
      {hideShape ? null : (
        <div
          className="shape rounded bg-soft-primary rellax d-md-block"
          style={{ width: "85%", height: "90%", right: "-1.5rem", bottom: "-1.8rem" }}
        />
      )}

      <figure className="rounded">
        <img src={`/img/photos/${imageName}.jpg`} srcSet={`/img/photos/${imageName}@2x.jpg 2x`} alt={imageName} />
      </figure>
    </Fragment>
  );
}
