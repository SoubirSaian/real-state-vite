import React from 'react';

const Contact = () => {
    //using web3 forms
    const [result,setResult] = React.useState('');

    const onSubmit = async (event) => {
        event.preventDefault();

        setResult('Sending.....');

        const formData = new formData(event.target);

        formData.append("access_key","your access key is here");

        const response = await fetch('https://api.web3form.com/submit',{
            method: 'POST',
            body: formData
        });

        const data = await response.json();

        if(data.success){
            setResult('form submitted successfully');
            event.target.reset();
        }else{
            console.log("ERROR",data);
            setResult(data.message);
        }
    }

    return (
        <div className="text-center px-6 py-20 lg:px-32 w-full overflow-hidden">
            
            <h1 className="text-center text-2xl sm:text-4xl font-bold mb-2"> Contact <span className="underline underline-offset-4 decoration-1 under font-light">Together</span></h1>

            <p className="text-center text-gray-500 mb-8"> Ready to make a move, lets build your future with us</p>

            <form onSubmit={onSubmit} className="max-w-2xl mx-auto text-gray-600 mt-8">
                <div className="flex flex-wrap">
                    <div className="w-full md:w-1/2 text-left md:pl-4">
                        Your Name
                        <input className="w-full border border-gray-300 rounded px-4 py-3 mt-2" type="text" placeholder="Enter name" name="Name" required />
                    </div>
                    <div className="w-full md:w-1/2 text-left md:pl-4">
                        Your Email
                        <input className="w-full border border-gray-300 rounded px-4 py-3 mt-2" type="email" placeholder="Enter email" name="Email" required />
                    </div>
                </div>

                <div className="my-6 text-left">
                    Your Message 
                    <textarea className="w-full h-48 border border-gray-300 rounded px-4 py-3 mt-2 resize-none" name="Message" placeholder="Enter message" required></textarea>
                </div>

                <button type="submit" className="bg-blue-600 text-white px-12 py-4 rounded">{result ? result : 'Send Message'}</button>
            </form>
        </div>
    );
};

export default Contact;