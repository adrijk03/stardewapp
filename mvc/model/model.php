<?php
class model
{
    private $xmlFile = __DIR__ . "/giftData.xml";

    public function getGiftData()
    {
        if (file_exists($this->xmlFile)) {
            $giftData = simplexml_load_file($this->xmlFile);
            return $giftData;
        } else {
            exit("Error al abir el archivo XML.");
        }
    }
}
