export default async function GetDateAPI() {
    let date = '';
    try {
      const res = await fetch('https://api.codebazan.ir/time-date/?td=date');
      date = await res.text();
    } catch (error) {
      console.error('Error fetching date:', error);
      date = 'Error fetching date';
    }
  
    return date
  }