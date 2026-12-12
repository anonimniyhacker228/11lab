function getDiscountPercent(orderAmount) {
    if (orderAmount < 1000) {
      return 0;
    } else if (orderAmount < 3000) {
      return 5;
    } else {
      return 10;
    }
  }
  