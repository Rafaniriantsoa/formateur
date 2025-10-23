<?php

header("content-type: application/json charset=utf-8");

function answer($response) 
{
    global $_REQUEST;
    
    $response['args'] = $_REQUEST;

    $response['time'] = date('d/m/Y H:i:s');


    if(isset($response['args']['mot_de_passe'])){
        unset($response['args']['mot_de_passe']);
    }

    if(isset($response['args']['c_mot_de_passe'])){
        unset($response['args']['c_mot_de_passe']);
    }

    echo json_encode($response);
}

function produceResult($result)
{
    answer(
        [
            'status' => 200,
            'result' => $result,
        ]
    );
}

function produceError($result)
{
    answer(
        [
            'status' => 400,
            'result' => $result,
        ]
    );
}


function formater($data){
    $data = trim($data);
    $data = htmlspecialchars($data);
    $data = stripslashes($data);
    $data = strip_tags($data);
    return $data;
}


?>
