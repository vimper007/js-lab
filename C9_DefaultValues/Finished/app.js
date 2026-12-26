function greet(name = '<Your name here>') {
    // name = name || '<Your name here>';
    console.log('Hello ' + name);    
}

greet('Tony');
greet();