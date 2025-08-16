import useSWR, { mutate } from 'swr'
import { useEffect, useState, useRef } from 'react';

const fetcher = async (url) => {
    const token = localStorage.getItem('token');
    if (!token) throw new Error('No token found');

    try {
        const result = await axios.get(url, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        if (result.status === 200) {
            return result.data;
        } else {
            console.error("Fetch error: ", error)
            throw new Error('Failed to fetch data')
        }
    } catch (error) {
        console.error("Fetch error: ", error)
        throw error;
    }
}

const useData = (url,prefix) => {
    // debugger
    const { data, error } = useSWR(url, fetcher,
        // {
        //     onErrorRetry: (error, key, config, revalidate, { retryCount }) => {
        //         // Stop retrying after 3 attempts
        //         if (retryCount >= 3) return;

        //         // Retry after 5 seconds
        //         setTimeout(() => revalidate({ retryCount }), 5000);
        //     }
        // }
    )

    return { [`${prefix}Data`]: data, [`${prefix}Error`]:error}
}

const useCountdownTimer = (command, commandSetter) => {
  const [timeLeft, setTimeLeft] = useState(0); // Initial state is 0
  const timerIdRef = useRef(null);

  useEffect(() => {
    const startCountdown = (duration) => {
      const endTime = Date.now() + duration;
      localStorage.setItem('countdownEndTime', endTime);

      const updateCountdown = () => {
        const currentTime = Date.now();
        const remainingTime = endTime - currentTime;

        if (remainingTime <= 0) {
          setTimeLeft(0);
          clearInterval(timerIdRef.current);
          localStorage.removeItem('countdownEndTime');
          commandSetter(false);
        } else {
          setTimeLeft(remainingTime);
        }
      };

      timerIdRef.current = setInterval(updateCountdown, 1000);
      updateCountdown(); // Run immediately to show the initial countdown
    };

    const storedEndTime = localStorage.getItem('countdownEndTime')
    if (storedEndTime) {
      const remainingTime = storedEndTime - Date.now();
      if (remainingTime > 0) {
        setTimeLeft(remainingTime);
        startCountdown(remainingTime);
      } else {
        localStorage.removeItem('countdownEndTime');
        setTimeLeft(0);
        
      }
    }

    if(!storedEndTime) {
        setTimeLeft(0)
    }

    if (command === 'start') {
      startCountdown(4 * 60 * 1000); // 4 minutes in milliseconds
    }


    return () => clearInterval(timerIdRef.current)
  }, [command, commandSetter])

  const formatTime = (milliseconds) => {
    if(milliseconds == 0) {
        return false
    }
    const totalSeconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  }

  return formatTime(timeLeft)
}

export { useData, useCountdownTimer }