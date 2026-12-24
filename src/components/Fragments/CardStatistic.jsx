import React from "react";
import Card from "../Elements/Card";

function CardStatistic(props) {
  const { data } = props;

  return (
    <>
      <Card
        title="Statistics"
        desc={data.map((item) => (
          <div key={item.id}>
            {item.date} {item.amountThisWeek} {item.amountLastWeek}
          </div>
        ))}
      />
    </>
  );
}

export default CardStatistic;
