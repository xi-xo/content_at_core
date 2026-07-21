export const scriptTimeCalculator = (time: number) => {
    const totalWords = 150;
    const millisecondsPerWord = 0.033
    const oneSecondInMilliseconds = 1000;
    const totalDuration = (time * totalWords ) * millisecondsPerWord * oneSecondInMilliseconds;
    return  totalDuration;
};

