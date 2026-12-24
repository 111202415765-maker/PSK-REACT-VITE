import React from "react";
import Card from "../Elements/Card";

function CardGoal(props) {
  const { data } = props;

  return (
    <>
      <Card
        title="Goals"
        desc={
          data?.target_amount ? (
            <>
              <p className="text-sm text-gray-02">Target Amount</p>
              <p className="mb-3 text-xl font-bold text-defaultBlack">
                {data.target_amount}
              </p>
              <p className="text-sm text-gray-02">Present Amount</p>
              <p className="text-xl font-bold text-primary">
                {data.present_amount}
              </p>
            </>
          ) : (
            "Belum ada data goals."
          )
        }
      />
    </>
  );
}

export default CardGoal;
