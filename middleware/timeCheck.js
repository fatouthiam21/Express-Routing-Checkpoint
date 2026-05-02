const timeCheck = (req, res, next) => {
  const date = new Date();

  const day = date.getDay(); // 0 = dimanche, 6 = samedi
  const hour = date.getHours();

  const isWeekDay = day >= 1 && day <= 5;
  const isWorkingHours = hour >= 9 && hour <= 17;

  if (isWeekDay && isWorkingHours) {
    next();
  } else {
    res.send("<h1>Application disponible du lundi au vendredi de 9h à 17h</h1>");
  }
};

module.exports = timeCheck;