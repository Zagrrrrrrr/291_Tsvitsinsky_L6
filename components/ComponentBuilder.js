export class ComponentBuilder {
    create(tag, attributes = {}, content = '') {
        const element = document.createElement(tag);
        
      
        for (const [key, value] of Object.entries(attributes)) {
            if (key.startsWith('on')) {
                element[key] = value;
            } else {
                element.setAttribute(key, value);
            }
        }
        
     
        if (typeof content === 'string') {
            element.innerHTML = content;
        } else if (content instanceof Node) {
            element.appendChild(content);
        }
        
        return element;
    }
    
    append(parent, ...children) {
        children.forEach(child => {
            if (child) {
                parent.appendChild(child);
            }
        });
        return parent;
    }
}