// Author: Harnish Prajapati, Krish Patel

const FormInput = ({ id, label, ...props }) => {
  return (
    <div className="form-group">
      <label htmlFor={id}>{label}</label>
      <input id={id} {...props} />
    </div>
  );
};

export default FormInput;