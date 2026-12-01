const describeNumber = (number) =>
{
    const isPositive = (number) =>
    {
        if(number > 0)
            {
                return true;
            }
        else
            {
                return false;
            }
    }

    const isNegative = (number) =>
        {
            if(number < 0)
                {
                    return true;
                }
            else
                {
                    return false;
                }
        }

    const isZero = (number) =>
        {
            if(number === 0)
                {
                    return true;
                }
            else
                {
                    return false;
                }
        }
    const isEven = (number) =>
        {
            if(number % 2 === 0)
                {
                    return true;
                }
            else
                {
                    return false;
                }
        }

    const numberArray = [{positive:`${isPositive(number)}`,negative:`${isNegative(number)}`,zero:`${isZero(number)}`, even:`${isEven(number)}`}];
    return numberArray;
}

console.log(describeNumber(8));
console.log(describeNumber(-3));
console.log(describeNumber(0));
console.log(describeNumber(7));
