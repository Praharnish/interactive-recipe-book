// Author: Harnish Prajapati, Krish Patel



const FormTextarea = ({ id, label, ...props }) => {
  return (
    <div className="form-group">
      <label htmlFor={id}>{label}</label>
      <textarea id={id} {...props} />
    </div>
  );
};

export default FormTextarea;


