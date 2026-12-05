import React from 'react';
import classNames from 'classnames';
import PropTypes from 'prop-types';

const Task = ({id, done, text, onChange, onDelete}) => {
    return (
<li className={classNames('list-item', {'list-item_done': done})}>
            <input type="checkbox" onChange={() => onChange(id)} className="list-item__checkbox" defaultChecked={done}/>
        <span className='list-item__text'>{text}</span>
        <button onClick={() => onDelete(id)} className="list-item__delete-btn"></button>
         </li>
         )
}
export default Task;

Task.propTypes = {
    id: PropTypes.string.isRequired,
    done: PropTypes.bool.isRequired,
    text: PropTypes.string.isRequired,
    onChange: PropTypes.func.isRequired,
    onDelete: PropTypes.func.isRequired,
}